export type SectionTypes = {
  heading: string;
  content: string;
};

export type BlogDataTypes = {
  id: string;
  created_at: string;
  title: string;
  introduction: string;
  sections: SectionTypes[];
  conclusion: string;
};

export type AiRespond = {
  title: string;
  introduction: string;
  sections: SectionTypes[];
  conclusion: string;
};
