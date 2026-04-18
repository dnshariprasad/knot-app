// Common styled components and utilities

export const flexCenter = `
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const flexBetween = `
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const flexColumn = `
  display: flex;
  flex-direction: column;
`;

export const truncate = `
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const responsive = {
  mobile: "@media (max-width: 576px)",
  tablet: "@media (max-width: 768px)",
  desktop: "@media (min-width: 768px)",
};
