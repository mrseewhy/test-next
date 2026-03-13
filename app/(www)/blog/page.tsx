import Link from 'next/link'

const page = () => {
    return (
        <div>page
            <ul>
                <li>
                    <Link href={"Hello"}>Blog 1 </Link>
                </li>
            </ul>

        </div>
    )
}

export default page