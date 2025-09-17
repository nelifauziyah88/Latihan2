import Navbar from "@/app/components/Navbar";
import BlogCard from "../components/BlogCard";

interface BlogProp {
  params: { id: string };
}

export default function BlogDetail({ params }: BlogProp) {
  return (
    <>
    <Navbar></Navbar>
    <BlogCard 
      title={`Detail Blog dengan ID: ${params.id}`} 
      description="Ini contoh deskripsi blog" 
    />

    </>
  );
}
