import { logoService } from "@/services/logo-service";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const Logo = () => {
  const [image, setImage] = useState({ imagePath: "" });

  // async function fetchData() {
  //   try {
  //     const response=await logoService.get()
  //     setImage(response)

  //     console.log(response.imagePath);
      
  //   } catch (err) {
  //     console.error("Fetch error:", err)
  //   }
  // }

  // fetchData()
  return (
    <>
      {image?.imagePath ? (
        <Image src={image.imagePath} alt="Buta Games" width={50} height={60} />
      ) : <p>Logo</p>}
    </>
  );
};

export default Logo;
