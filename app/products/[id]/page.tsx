import { ProductDetailStorefront } from "@/components/furniture/FurnitureStorefront";
export default async function ProductPage({params}:{params:Promise<{id:string}>}){const {id}=await params;return <ProductDetailStorefront id={id}/>;}
