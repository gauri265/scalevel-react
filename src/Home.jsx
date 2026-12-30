function Home({ onOpenUserDetails }){
    return (
        <>
        <h1>Welcome to my home page </h1>
        <button onClick={onOpenUserDetails}>User Details</button>
        </>
    )
}

export default Home