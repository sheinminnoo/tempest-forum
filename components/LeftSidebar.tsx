import Link from "next/link";
import { FaRegNewspaper } from "react-icons/fa";
import { IoMdHome } from "react-icons/io";
import { IoIosLogOut } from "react-icons/io";
import { GoCommentDiscussion } from "react-icons/go";
import { TbChartBarPopular } from "react-icons/tb";
import { CiShoppingTag } from "react-icons/ci";
import ROUTES from "@/routes";

function LeftSidebar() {
  return (
    <aside className="w-1/5 px-5 py-3">
      <ul className="space-y-6">
        <li>
          <Link
            href={ROUTES.HOME}
            className="flex items-center gap-3 bg-accent hover:bg-accent/80 text-white font-semibold px-4 py-2 rounded-xl transition-colors duration-200"
          >
            <IoMdHome size={20} />
            <span>Home</span>
          </Link>
        </li>

        <li>
          <Link
            href={ROUTES.NEWEST}
            className="flex items-center gap-3 bg-border hover:bg-accent/80 text-white font-semibold px-4 py-2 rounded-xl transition-colors duration-200"
          >
            <FaRegNewspaper size={20} />
            <span>Newest</span>
          </Link>
        </li>
        <li>
          <Link
            href={ROUTES.ASK_QUESTION}
            className="flex items-center gap-3 bg-border hover:bg-accent/80 text-white font-semibold px-4 py-2 rounded-xl transition-colors duration-200"
          >
            <GoCommentDiscussion size={20} />
            <span>Ask a new discussion</span>
          </Link>
        </li>
        <li>
          <Link
            href={ROUTES.POPULAR}
            className="flex items-center gap-3 bg-border hover:bg-accent/80 text-white font-semibold px-4 py-2 rounded-xl transition-colors duration-200"
          >
            <TbChartBarPopular size={20} />
            <span>Popular</span>
          </Link>
        </li>
        <li>
          <Link
            href={ROUTES.TAGS}
            className="flex items-center gap-3 bg-border hover:bg-accent/80 text-white font-semibold px-4 py-2 rounded-xl transition-colors duration-200"
          >
            <CiShoppingTag size={20} />
            <span>Tags</span>
          </Link>
        </li>
        <li>
          <Link
            href="/"
            className="flex items-center gap-3 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors duration-200"
          >
            <IoIosLogOut size={20} />
            <span>Logout</span>
          </Link>
        </li>
      </ul>
    </aside>
  );
}

export default LeftSidebar;
