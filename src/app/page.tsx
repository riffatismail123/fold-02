import React from 'react'

const page = () => {
  return (
    <div>
      <figure className="md:flex bg-pink-100 rounded-xl p-8 md:p-8 dark:bg-pink-300">
  <img className="w-34 h-34 md:w-58 md:h-auto  rounded-full mx-auto" src="/riffat.jpeg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-bold text mr-50">
        Leadership is the capacity to translate vision into reality
      </p>
    </blockquote>
    <figcaption className="font-bold">
      <div className="text-sky-700 dark:text-sky-700">
        Riffat Ismail
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, PAIB
      </div>
    </figcaption>
  </div>
</figure>

    </div>
  )
}

export default page
