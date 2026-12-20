import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center  border-b px-6 py-4 justify-between">
      
      
      <div>
       <p className="text-xl font-bold text-indigo-700">
        UniShare
      </p>
      </div>
      
      
      <div className=" flex gap-10 ">
     <Link
        href="/login"
        className="rounded-lg bg-indigo-700 px-4 py-2 text-white hover:bg-indigo-800"
      >
        Log in
      </Link>
      <Link
        href="/register"
        className="rounded-lg bg-indigo-700 px-4 py-2 text-white hover:bg-indigo-800"
      >
        register
      </Link>
     </div>

      
    </nav>
  );
}