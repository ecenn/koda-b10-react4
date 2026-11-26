import { useState } from "react"
import { Link } from "react-router"

function Contact() {
    const [friend, setFriend] = useState([])

    function submitHandler(e) {
        e.preventDefault()

        const newFriend = {
            name: e.target.name.value,
            date: e.target.date.value,
            email: e.target.email.value
        }

        const scheduledFriends = JSON.parse(localStorage.getItem("friend"))
        let updatedFriends = []

        if (scheduledFriends) {
            updatedFriends = [...scheduledFriends, newFriend]
        } else {
            updatedFriends.push(newFriend)
        }

        setFriend(updatedFriends)
        localStorage.setItem("friend", (JSON.stringify(updatedFriends)))
        e.target.reset()
    }

    return (
        <div className='font-mono'>
            <nav className='flex justify-between items-center'>
                <div className='p-4'>Jason</div>
                <div className='flex justify-center items-center gap-2 p-2'>
                    <Link className="p-2" to="/">Home</Link>
                    <Link className="p-2" to="/about">About</Link>
                    <Link className="p-2" to="/contact">Contact</Link>
                </div>
            </nav>
            <section className='px-2 py-6 flex flex-col items-center'>
                <h1 className='text-6xl font-bold'>Contact</h1>
                <form action="" className="flex flex-col w-1/2 gap-2" onSubmit={submitHandler}>
                    <h1 className="text-lg text-center font-bold p-4">Jas, kenalan yuk!</h1>
                    <label className="pt-2 pb-1 px-1" htmlFor="name">Lo bisa panggil gue</label>
                    <input className="pt-1 pb-1 px-1 border-b border-gray-300 text-gray-800 placeholder:text-gray-400 focus:outline-none" type="text" name="name" id="name" placeholder="Your name" />
                    <label className="pt-2 pb-1 px-1" htmlFor="date">Kalo di tanggal ini gas gak?</label>
                    <input className="pt-1 pb-1 px-1 border rounded border-gray-300 text-gray-400 focus:outline-none" type="date" name="date" id="date" />
                    <label className="pt-2 pb-1 px-1" htmlFor="email">Infoin ya kalo bisa!</label>
                    <input className="pt-1 pb-1 px-1 border-b border-gray-300 text-gray-800 placeholder:text-gray-400 focus:outline-none" type="email" name="email" id="email" placeholder="Your email" />
                    <button className="mt-2 mb-6 p-2 border rounded bg-gray-900 text-white cursor-pointer" type="submit">See ya!</button>
                </form>
                {(friend.length == 0)
                    ? <div className="flex justify-center">Belum ada janji ketemuan sama siapa-siapa :)</div>
                    : <>
                        <div className="flex justify-center">Udah ada deng ternyata :p</div>
                        <table className="justify-center m-auto">
                            <thead>
                                <tr className="*:p-2">
                                    <th>Temen Baru</th>
                                    <th>Tanggal Ketemuan</th>
                                </tr>
                            </thead>
                            <tbody>
                                {friend.map((person) =>
                                    <tr className="text-center">
                                        <td>{person.name}</td>
                                        <td>{person.date}</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </>}
            </section>
            < footer className='flex justify-between p-4'>
                <div>Portfolio</div>
                <div>2026</div>
            </footer>
        </div >
    )
}

export default Contact