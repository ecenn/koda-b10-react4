import {createBrowserRouter, RouterProvider, Link} from 'react-router'

function Home() {
    return (
        <div className='font-mono'>
            <nav className='flex justify-between items-center'>
                <div className='p-2'>Jason</div>
                <ul className='flex justify-center items-center gap-2 p-2'>
                    <li className='p-2'>Home</li>
                    <li className='p-2'>About</li>
                    <li className='p-2'>Contact</li>
                </ul>
            </nav>
            <section className='p-2'>
                <h1 className='text-6xl font-bold'>Home</h1>
                <p></p>
            </section>
            <footer className='flex justify-between p-2'>
                <div>Portfolio</div>
                <div>2026</div>
            </footer>
        </div>
    )
}

export default Home