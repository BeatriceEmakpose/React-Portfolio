function ProjectCard({ name, description, image, link }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col">
      
      {image ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          <img
            src={image}
            alt={name}
            className="w-full max-h-48 object-cover mb-4 rounded-lg"
          />
        </a>
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center mb-4 rounded-lg">
          No Image
        </div>
      )}

      <h2 className="font-semibold text-xl mb-2">{name}</h2>
      <p className="text-gray-600 mb-4">{description}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline mt-auto"
      >
        View Project
      </a>
    </div>
  );
}

export default ProjectCard;
