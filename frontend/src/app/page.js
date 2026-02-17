import Image from "next/image";

export default function Home() {
  return (
    <span className="text-center text-sm text-blue-500">
      {process.env.description}
      Developing by {process.env.author}
    </span>
  );
}
