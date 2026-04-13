import { useState } from "react";
import { Button } from "../Button";

export const Caching = () => {
  const [res, setRes] = useState();
  const [etagRes, setEtagRes] = useState("");

  const handleClick = async () => {
    try {
      const response = await fetch("http://localhost:3000/caching", {
        method: "GET",
        headers: {
          // "Cache-Control": "no-store", // no caching - used for sensitive data
          "Cache-Control": "no-cache",
        },
      });
      setRes(response as any);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEtag = async () => {
    try {
      const response = await fetch("http://localhost:3000/etag", {
        method: "GET",
        // headers: {
        //   // "Cache-Control": "no-store", // no caching - used for sensitive data
        //   // "Cache-Control": "no-cache",
        // },
      });
      const etag = response.headers.get("etag");
      setEtagRes(etag);
      // setRes(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div>
        <div className="text-2xl font-bold underline">HTTP Caching</div>
        <div className="pl-4">
          <div className="inline-block text-lg font-medium">
            1. Cache-Control
          </div>
          <div className="pl-3 text-sm text-neutral-700">
            <div>• Cache-Control: no-store</div>
            <div>• Cache-Control: no-cache</div>
            <div>• Cache-Control: public, max-age=3600</div>
            <div>• Cache-Control: s-maxage=86400, max-age=60</div>
          </div>
          <details>
            <summary>Response</summary>
            <span className="text-sm text-neutral-600">
              * Inspect Network tab
            </span>
          </details>
          <Button onClick={handleClick}>Send Req</Button>
          <hr className="my-2" />
          <div className="inline-block font-medium">2. ETag</div>
          <details>
            <summary>Response</summary>
            <span className="text-sm text-neutral-600">
              <div>* Inspect Network tab</div>
              <div>Etag: {etagRes}</div>
            </span>
          </details>
          <Button onClick={handleEtag}>Send Req</Button>
        </div>
      </div>
    </>
  );
};
