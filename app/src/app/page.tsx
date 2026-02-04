"use client";

import { useConfig } from "@/context/ConfigContext";
import { useUser } from "@/context/UserContext";
import { createRedirect } from "@/lib/api/redirects";

function LinkInput() {

  const { setLink } = useConfig();

  function onLinkChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setLink(value)
  };

  return (
    <div className="flex flex-col justify-center items-start">
      <label className="font-mono font-semibold ms-3">Enter the link here:</label>
      <input className="bg-white border-solid border-2 h-10 p-4 rounded-xl" size={100} placeholder="https://www.long-url.com/example" type="text" onChange={onLinkChange} />
    </div>
  );
};

function NameInput() {

  const { setName } = useConfig();

  function onNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setName(value)
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <label className="font-mono font-semibold">
        Enter the name you want:
      </label>
      <div className="flex justify-center items-center gap-[1px] border-2 border-solid bg-white h-10 p-4 rounded-xl">
        <label htmlFor="name" className="font-bold">
          localhost:3000/r/
        </label>
        <input id="name" className="h-10 rounded-xl outline-none" size={10} type="text" autoComplete="off" onChange={onNameChange} />
      </div>
    </div>
  );
};

function ShortenButton() {

  const { user } = useUser();
  const { name, link, setCurrentRedirect } = useConfig();

  async function handleClick() {
    if (!user) {
      alert("You need to log in to shorten links!");
      return null;
    };
    const redirect = await createRedirect(name, link);
     if (redirect.status === 400) {
        alert("Invalid link!")
        return null;
    } else if (redirect.status === 409) {
      alert("Name is already taken!")
      return null;
    };
    setCurrentRedirect(redirect);
  };

  return (
    <div>
      <button className="
      bg-blue-500 
      h-13 
      w-35 
      text-white 
      rounded-lg 
      shadow-xl 
      font-bold 
      font-mono 
      text-xl 
      transition 
      duration-300 
      ease-in-out 
      hover:scale-110 
      hover:bg-blue-600
      "
        onClick={handleClick}
      >
        SHORTEN
      </button>
    </div>
  );
};

function CopyLinkButton() {

  const { currentRedirect } = useConfig();

  async function handleClick() {
    if (!currentRedirect) return null;
    navigator.clipboard.writeText(`localhost:3000/r/${currentRedirect.name}`);
    alert("Link copied to clipboard!")
  };

  return (
    <div>
      <button className="
      bg-blue-500 
      h-13 
      w-35 
      text-white 
      rounded-lg 
      shadow-xl 
      font-bold 
      font-mono 
      text-xl 
      transition 
      duration-300 
      ease-in-out 
      hover:scale-110 
      hover:bg-blue-600
      "
        onClick={handleClick}
      >
        COPY LINK
      </button>
    </div>
  );

}

function ShortenAnotherButton() {
    const { setCurrentRedirect } = useConfig();

  async function handleClick() {
    setCurrentRedirect(null);
  };

  return (
    <div>
      <button className="
      bg-gray-500 
      h-13 
      w-65 
      text-white 
      rounded-lg 
      shadow-xl 
      font-bold
      font-mono 
      text-xl 
      transition 
      duration-300 
      ease-in-out 
      hover:scale-110 
      hover:bg-gray-600
      "
        onClick={handleClick}
      >
        SHORTEN ANOTHER LINK
      </button>
    </div>
  );
}

function Background({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="
    h-screen 
    w-screen 
    flex 
    justify-center 
    items-center
    bg-[url('/bg.png')]
    bg-repeat
    bg-[length:150px_150px]
    animate-[diagonal-scroll_15s_linear_infinite]">
      {children}
    </div>
  );
};

function ShortenLinkWindow() {
  return (
    <div className="mt-15 h-[75%] w-[60%] bg-white rounded-4xl shadow-2xl flex flex-col justify-between items-center">
      <div className="h-[30%] flex justify-center items-center font-mono">
        <h1 className="font-bold text-5xl mt-20">
          Shorten your link here!
        </h1>
        <h2 className="font-semibold mt-25">
          (For free)
        </h2>
      </div>
      <div className="flex flex-col items-center gap-8">
        <LinkInput />
        <NameInput />
      </div>
      <div className="flex items-center h-[15%]">
        <ShortenButton />
      </div>
      <div className="h-[5%]" />
    </div>
  )
}

function ShortenedLinkWindow() {

  const { currentRedirect } = useConfig();

  if (!currentRedirect) return null;

  return (
    <div className="mt-15 h-[75%] w-[60%] bg-white rounded-4xl shadow-2xl flex flex-col justify-between items-center">
      <div className="h-[30%] flex justify-center items-center font-mono">
        <h1 className="font-bold text-5xl mt-20">
          Your link was shortened!
        </h1>
        <h2 className="font-semibold mt-25">
          (For free)
        </h2>
      </div>
      <div>
        <h2 className="font-semibold font-mono text-3xl">
          {`localhost:3000/r/${currentRedirect.name}`}
          </h2>
      </div>
      <div className="flex items-center h-[5%]">
        <CopyLinkButton />
      </div>
      <div className="flex items-center h-[5%]">
        <ShortenAnotherButton />
      </div>
      <div className="h-[10%]" />
    </div>
  )
}

export default function Home() {
  const { currentRedirect } = useConfig();
  return (
    <Background>
      {
        currentRedirect
          ?
          <ShortenedLinkWindow />
          :
          <ShortenLinkWindow />

      }
    </Background>
  );
};
