import React from "react";

// Method 1
// export const FirstName = (Props) => {
//   console.log(Props);

//   return <div>First Nname: {Props.data}</div>;
// };

// Method 2
// export const FirstName = (Props) => {
//   const { data } = Props;

//   return <div>First Nname: {data}</div>;
// };

// Method 3
export const FirstName = ({ data }) => {
  return <div>First Nname: {data}</div>;
};