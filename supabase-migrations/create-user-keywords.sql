-- 관심 키워드 테이블
CREATE TABLE IF NOT EXISTS user_keywords (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  keyword text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, keyword)
);

-- RLS 정책
ALTER TABLE user_keywords ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own keywords"
  ON user_keywords FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own keywords"
  ON user_keywords FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own keywords"
  ON user_keywords FOR DELETE
  USING (auth.uid() = user_id);
