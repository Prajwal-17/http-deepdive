import { useState } from "react";
import { CopyBlock } from "react-code-blocks";
import { Button } from "../Button";
import { urlEncoded } from "../codeblocks";

export const UrlEncoded = () => {
  const [details, setDetails] = useState({ name: "", age: "", height: "" });

  const handleClick = async () => {
    try {
      const resopnse = await fetch("http://localhost:3000/urlencoded", {
        method: "POST", // PUT, PATCH
        headers: {
          "Content-type": "x-www-form-urlencoded",
        },
        body: new URLSearchParams(details),
      });
      const data = await resopnse.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div>
        <div>application/x-www-form-urlencoded</div>
        <details>
          <summary>Code</summary>
          <CopyBlock text={urlEncoded} language="js" />
        </details>
        <div>Payload : name=sdfasdf&age=234&height=2</div>

        <div>
          <label>Name:</label>
          <input
            className="border"
            value={details.name}
            onChange={(e) => {
              setDetails((prev) => ({ ...prev, name: e.target.value }));
            }}
          />
          <label>Age:</label>
          <input
            className="border"
            value={details.age}
            onChange={(e) => {
              setDetails((prev) => ({ ...prev, age: e.target.value }));
            }}
          />
          <label>Height:</label>
          <input
            className="border"
            value={details.height}
            onChange={(e) => {
              setDetails((prev) => ({ ...prev, height: e.target.value }));
            }}
          />
        </div>

        <Button onClick={handleClick}>Send Req</Button>
      </div>
    </>
  );
};
