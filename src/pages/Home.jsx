import {Link} from "react-router-dom";
import profile from "../assets/profile.png";

function Home() {

    return (
        <section className="text-center p-6 max-w-4xl mx-auto">
            <img src={profile} alt="Profile" className="w-32 h-32 rounded-full mx-auto mb-4"/>
            <h1 className="text-4xl font-bold">Hi, I'm [Your Name]</h1>
            <p className="mt-4 text-gray-600">Aspiring Developer | Web & Creative Media</p>
            <Link to="/projects" className="mt-6 inline-block bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            View my Projects 
            </Link>

        </section>
    )

}

export default Home;