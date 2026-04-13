import { Button } from "./Button";
import { Caching } from "./components/Caching";
import { Encoding } from "./components/Encoding";
import { UrlEncoded } from "./components/UrlEncoded";

export default function App() {
  const handleOptions = async () => {
    try {
      const response = await fetch("http://localhost:3000/options", {
        method: "OPTIONS",
      });

      if (!response.ok) {
        console.log("Server error");
      }

      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="h-screen w-full p-8">
        <h1 className="text-2xl font-bold">HTTP Deep Dive</h1>
        <div className="mt-5 text-lg font-medium">HTTP Methods</div>

        <div>
          <div className="text-lg font-medium underline">OPTIONS</div>
          <div>
            <span>Url - </span>
            <a
              href="http://localhost:3000/options"
              target="_blank"
              className="text-blue-600 hover:underline"
            >
              http://localhost:3000/options
            </a>
          </div>
          <Button onClick={handleOptions}>Send Req</Button>
        </div>
        <hr className="my-2" />
        <div>
          <div className="text-lg font-medium underline">Headers</div>
          <UrlEncoded />
          <hr className="my-2" />
          <Encoding />
          <hr className="my-2" />
          <Caching />
        </div>
      </div>
    </>
  );
}
