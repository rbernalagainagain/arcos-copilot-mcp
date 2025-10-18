// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
export type EventOperatorNote = {
  id: number;
  type: string | null;
  iecCategory: string | null;
  severity: string | null;
  userCode: string | null;
  message: string | null;
  componentName: string | null;
  author: string;
  comments: number | null;
  utcLastModified: string;
};
