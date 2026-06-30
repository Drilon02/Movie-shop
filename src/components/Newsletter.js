import { useLocalStorage } from '@uidotdev/usehooks'
import React from 'react'

function Newsletter() {
    const [Newsletter, setNewletter] = useLocalStorage('newsletter', [])


    const handleNewsletterSubmit = e => {
        e.preventDefault()
    const email = e.target.elements['email'].value
    const email_exists = Newsletter.filter(email_address => email_address == email).length

    if(email_exists) {
        alert(`${email} already exists. Please try new one.`) 
        e.target.reset()
    } else {
        setNewletter([... Newsletter, email])
    e.target.reset()
    alert('${email} was subscribe successfully')
    }
}

    return (
    <> 
    <section className="bg-white dark:bg-gray-900">
    <div className="max-w-3xl px-6 py-16 mx-auto text-center">
        <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Do you want to inform for New Movies?</h1>
        <p className="max-w-md mx-auto mt-5 text-gray-500 dark:text-gray-400">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis, minus tempora nemo quos</p>
        <form onSubmit={handleNewsletterSubmit}>
        <div className="flex flex-col mt-8 space-y-3 sm:space-y-0 sm:flex-row sm:justify-center sm:-mx-2">
            <input id="email" type="text" name= "email" className="px-4 py-2 text-gray-700 bg-white border rounded-md sm:mx-2 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40" placeholder="Email Address"/>

            <button className="px-4 py-2 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-gray-700 rounded-md sm:mx-2 hover:bg-gray-400 focus:outline-none focus:bg-gray-400">
                SUBSCRIBE</button>
        </div>
        </form>
    </div>
</section>
    </>
  )
}

export default Newsletter