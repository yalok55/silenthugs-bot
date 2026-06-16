-- Silent Hugs (Dategram Clone) Database Schema
-- PostgreSQL with simple lat/long for location

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Table
CREATE TABLE users (
    telegram_id BIGINT PRIMARY KEY,
    username VARCHAR(100),
    first_name VARCHAR(100),
    
    -- Profile
    gender VARCHAR(20) CHECK (gender IN ('man', 'woman', 'non-binary')),
    target_gender VARCHAR(20) CHECK (target_gender IN ('men', 'women', 'everyone')),
    dob DATE CHECK (dob <= CURRENT_DATE - INTERVAL '18 years'),
    bio TEXT CHECK (LENGTH(bio) <= 200),
    photos TEXT[] DEFAULT '{}',
    interests TEXT[] DEFAULT '{}',
    
    -- Location
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    city VARCHAR(100),
    
    -- Gamification
    coins INTEGER DEFAULT 50,
    is_vip BOOLEAN DEFAULT FALSE,
    vip_expires_at TIMESTAMP,
    
    -- Activity
    reactions_today INTEGER DEFAULT 0,
    reactions_reset_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    is_online BOOLEAN DEFAULT FALSE,
    ghost_mode BOOLEAN DEFAULT FALSE,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT valid_age CHECK (EXTRACT(YEAR FROM AGE(dob)) >= 18)
);

-- Reactions Table (Core Dategram Feature)
CREATE TABLE reactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id BIGINT NOT NULL REFERENCES users(telegram_id) ON DELETE CASCADE,
    receiver_id BIGINT NOT NULL REFERENCES users(telegram_id) ON DELETE CASCADE,
    
    -- 5 Reaction Types
    reaction_type VARCHAR(20) NOT NULL CHECK (reaction_type IN ('fire', 'heart', 'handshake', 'laugh', 'crown')),
    
    -- Matching
    is_matched BOOLEAN DEFAULT FALSE,
    is_seen BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- One reaction per person per type
    UNIQUE(sender_id, receiver_id, reaction_type)
);

-- Matches Table (Mutual Likes)
CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_one BIGINT NOT NULL REFERENCES users(telegram_id) ON DELETE CASCADE,
    user_two BIGINT NOT NULL REFERENCES users(telegram_id) ON DELETE CASCADE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Ensure unique match
    CHECK (user_one < user_two),
    UNIQUE(user_one, user_two)
);

-- Daily Check-ins (Earn Coins)
CREATE TABLE daily_checkins (
    telegram_id BIGINT PRIMARY KEY REFERENCES users(telegram_id) ON DELETE CASCADE,
    last_checkin DATE,
    streak INTEGER DEFAULT 0,
    total_checkins INTEGER DEFAULT 0
);

-- Coin Transactions (Audit Log)
CREATE TABLE coin_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    telegram_id BIGINT NOT NULL REFERENCES users(telegram_id) ON DELETE CASCADE,
    
    amount INTEGER NOT NULL,
    transaction_type VARCHAR(50) NOT NULL,
    description TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Profile Boosts (VIP Feature)
CREATE TABLE profile_boosts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    telegram_id BIGINT NOT NULL REFERENCES users(telegram_id) ON DELETE CASCADE,
    
    boost_type VARCHAR(20) CHECK (boost_type IN ('top_ranked', 'unlimited_reactions', 'see_who_liked')),
    expires_at TIMESTAMP NOT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Referrals (Invite Friends)
CREATE TABLE referrals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    referrer_id BIGINT NOT NULL REFERENCES users(telegram_id) ON DELETE CASCADE,
    referred_id BIGINT NOT NULL REFERENCES users(telegram_id) ON DELETE CASCADE,
    
    coins_awarded BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(referrer_id, referred_id)
);

-- Indexes for Performance
CREATE INDEX idx_users_location ON users(latitude, longitude) WHERE is_active = TRUE;
CREATE INDEX idx_users_gender ON users(gender, target_gender) WHERE is_active = TRUE;
CREATE INDEX idx_users_online ON users(is_online, last_active) WHERE is_online = TRUE;

CREATE INDEX idx_reactions_receiver ON reactions(receiver_id, is_seen) WHERE is_seen = FALSE;
CREATE INDEX idx_reactions_sender ON reactions(sender_id, created_at DESC);
CREATE INDEX idx_reactions_type ON reactions(reaction_type);

CREATE INDEX idx_matches_users ON matches(user_one, user_two);

-- Function to reset daily reactions
CREATE OR REPLACE FUNCTION reset_daily_reactions()
RETURNS void AS $$
BEGIN
    UPDATE users
    SET reactions_today = 0,
        reactions_reset_at = CURRENT_TIMESTAMP
    WHERE reactions_reset_at < CURRENT_TIMESTAMP - INTERVAL '24 hours';
END;
$$ LANGUAGE plpgsql;

-- Function to find nearby users using Haversine formula
CREATE OR REPLACE FUNCTION find_nearby_users(
    user_id BIGINT,
    max_distance_km INTEGER DEFAULT 50,
    limit_count INTEGER DEFAULT 20
)
RETURNS TABLE(
    telegram_id BIGINT,
    first_name VARCHAR,
    distance_km NUMERIC
) AS $$
DECLARE
    user_lat DOUBLE PRECISION;
    user_lon DOUBLE PRECISION;
    user_target_gender VARCHAR;
BEGIN
    -- Get current user's location and preferences
    SELECT latitude, longitude, target_gender 
    INTO user_lat, user_lon, user_target_gender
    FROM users WHERE users.telegram_id = user_id;

    IF user_lat IS NULL OR user_lon IS NULL THEN
        RETURN;
    END IF;

    RETURN QUERY
    SELECT 
        u.telegram_id,
        u.first_name,
        ROUND(
            (6371 * acos(
                LEAST(1.0, GREATEST(-1.0,
                    cos(radians(user_lat)) * cos(radians(u.latitude)) * 
                    cos(radians(u.longitude) - radians(user_lon)) + 
                    sin(radians(user_lat)) * sin(radians(u.latitude))
                ))
            ))::NUMERIC, 
            1
        ) AS distance_km
    FROM users u
    WHERE u.telegram_id != user_id
        AND u.is_active = TRUE
        AND u.ghost_mode = FALSE
        AND u.latitude IS NOT NULL
        AND u.longitude IS NOT NULL
        -- Filter by gender preference
        AND (
            user_target_gender = 'everyone' OR
            (user_target_gender = 'men' AND u.gender = 'man') OR
            (user_target_gender = 'women' AND u.gender = 'woman')
        )
        -- Distance filter using Haversine
        AND (
            6371 * acos(
                LEAST(1.0, GREATEST(-1.0,
                    cos(radians(user_lat)) * cos(radians(u.latitude)) * 
                    cos(radians(u.longitude) - radians(user_lon)) + 
                    sin(radians(user_lat)) * sin(radians(u.latitude))
                ))
            )
        ) <= max_distance_km
    ORDER BY distance_km ASC
    LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;
