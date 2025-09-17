import Navbar from "@/app/components/Navbar";
import BlogCard from "../../components/BlogCard";

interface BlogProp {
  params: { id: string; tittle: string };
}

export default function BlogDetail({ params }: BlogProp) {
  return (
    <>
    <Navbar></Navbar>
    <BlogCard
      title={`Detail Blog dengan ID: ${params.id}`}
      description={`Judul blog: ${params.tittle}`}
    />

    </>
  );
}
