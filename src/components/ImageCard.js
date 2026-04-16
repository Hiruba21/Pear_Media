import React from 'react';

const ImageCard = ({ imageUrl }) => {
  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <img src={imageUrl} alt="Generated" className="w-full h-auto rounded-lg" />
    </div>
  );
};

export default ImageCard;