import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-4xl font-bold mb-4">Welcome to Mali Management Solutions</h1>
        <p className="text-lg text-gray-600">Your solution for efficient management</p>
        <Image
          src="/mali-logo.png" // Ensure you have a logo image in the public directory
          alt="Mali Management Solutions Logo"
          width={200}
          height={200}
          className="mt-8"
        />
      </div>
    </main>
  
  );
}
