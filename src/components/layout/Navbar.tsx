import Link from 'next/link'
import React from 'react'
const data = [
    {
        id: 1,
        title: "Home",
        href: "/home"
    },
     {
        id: 2,
        title: "about",
        href: "/about"
    },
     {
        id: 3,
        title: "service",
        href: "/service"
    },
     {
        id: 4,
        title: "blog",
        href: "/blog"
    },
     {
        id: 5,
        title: "contact",
        href: "/contact"
    }
]

const Navbar = () => {
  return (
    <nav>
      <div className="container">
        <ul>
            {data.map((item,index) => (
            <li key={index}>
                <Link href={item.href}>{item.title}</Link>
            </li>

            ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar