import Link from "next/link";

export default function Home(){
  return(
    <>
    <h1>HOME PAGE</h1>
<ul>
  <li>
<Link href="/about">Aboutpage</Link>
  </li>
  <li>
    <Link href="/contact">Contactpage</Link>
  </li>
</ul>
    
    </>
  )
}