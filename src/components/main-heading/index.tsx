function MainHeading({ title, substitle }: { title: string; substitle: string }) {
    return (
      <>
        <span className="uppercase text-amber-600 font-semibold leading-4 tracking-wider block mb-2"> {substitle} </span>
        <h2 className="text-purple-900 font-bold text-4xl italic"> {title} </h2>
      </>
    )
  }
  
  export default MainHeading
  