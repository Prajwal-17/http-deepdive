export const urlEncoded = `
  const resopnse = await fetch("http://localhost:3000/urlencoded", {
    method: "POST", // PUT, PATCH
    headers: {
      "Content-type": "x-www-form-urlencoded",
    },
    body: new URLSearchParams(details), // detail is a object {name: "prajwal", age: "8", height: "2.3"}
  });
  `;

export const options = `
  const response = await fetch("http://localhost:3000/options", {
    method: "OPTIONS",
  });
  `;
