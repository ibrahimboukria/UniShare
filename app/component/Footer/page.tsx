import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-3 border-t px-6 py-8">
      <Link href="/" className="text-xl font-bold text-indigo-700">
        UniShare
      </Link>

      <p className="text-sm text-gray-500">
        © 2027 UniShare. All rights reserved.
      </p>

      <div className="flex gap-4 text-2xl text-gray-500">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hover:text-indigo-700"
        >
          <FaGithub />
        </a>
        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hover:text-indigo-700"
        >
          <FaLinkedin />
        </a>
      </div>
    </footer>
  );
}