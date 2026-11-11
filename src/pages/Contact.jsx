import { Link } from "react-router"

function Contact() {
    return (
        <div className='font-mono'>
            <nav className='flex justify-between items-center'>
                <div className='p-2'>Jason</div>
                <div className='flex justify-center items-center gap-2 p-2'>
                    <Link className="p-2" to="/">Home</Link>
                    <Link className="p-2" to="/about">About</Link>
                    <Link className="p-2" to="/contact">Contact</Link>
                </div>
            </nav>
            <section className='py-6 flex justify-center'>
                <h1 className='text-6xl font-bold'>Contact</h1>
                <form action="">
                    
                </form>
            </section>
            <footer className='flex justify-between p-2'>
                <div>Portfolio</div>
                <div>2026</div>
            </footer>
        </div>
    )
}

export default Contact