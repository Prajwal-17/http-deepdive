import { useState } from "react";
import { Button } from "../Button";

export const Encoding = () => {
  const [text, setText] = useState("");

  const handleClick = async () => {
    try {
      const response = await fetch("http://localhost:3000/rawdata", {
        method: "GET",
        // headers: {
        //  ""
        // }
      });
      const data = await response.text();
      console.log(data);
      setText(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div>
        <div>Accept-Encoding & Content-Encoding</div>
        <details>
          <summary>Response</summary>
          {text}
        </details>

        <Button onClick={handleClick}>Send Req</Button>
      </div>
    </>
  );
};
