import { redirect } from "next/navigation";

export async function getDataHome() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/objects/68f7beab1738fb39eb59c75a?pretty=true&read_key=${process.env.READ_KEY}&depth=1&props=slug,title,metadata,type`,
      { next: { revalidate: 120 } }
    );

    if (!res.ok) {
      throw new Error(`Erro HTTP: ${res.status}`);
    }

    return res.json();
  } catch (err) {
    console.error("Erro ao buscar dados:", err);
    throw new Error("Failed to fetch data");
  }
}

export async function getSubMenu() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/objects?pretty=true&query=%7B%22type%22:%22pages%22%7D&limit=10&skip=0&read_key=${process.env.READ_KEY}&depth=1&props=slug,title,type`, { next: { revalidate: 120 } })

    if (!res.ok) {
      throw new Error("Failed to fetch menu data")
    }

    return res.json();

  } catch (err) {
    throw new Error("Failed to fetch menu data")
  }
}

export async function getItemBySlug(itemSlug: String) {
  const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/objects`

  const queryParams = new URLSearchParams({
    query: JSON.stringify({
      slug: itemSlug
    }),
    props: 'slug,title,content,metadata',
    read_key: process.env.READ_KEY as string
  })

  const url = `${baseUrl}?${queryParams.toString()}`;

  try {

    const res = await fetch(url, { next: { revalidate: 120 } })

    if(!res.ok){
      throw new Error("Failed get item by slug")
    }

    return res.json();

  } catch (err) {
    redirect("/")
  }
}

