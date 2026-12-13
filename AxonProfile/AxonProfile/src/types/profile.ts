export type Profile = {
  id: string;
  username: string;
  display_name: string;
  bio: string;
  avatar_url: string | null;
  banner_url: string | null;
  theme: string;
  is_public: boolean;
  created_at: string;
  updated_at?: string;
};

export type SocialLink = {
  id: string;
  user_id: string;
  label: string;
  url: string;
  sort_order: number;
};

export type Badge = {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
};
