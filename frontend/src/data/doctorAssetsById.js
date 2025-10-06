// frontend/src/data/doctorAssetsById.js
const BACKEND = "http://localhost:8080";
const images = import.meta.glob('../../assets/doc*.png', { eager: true });
export const doctorImgById = (id) => `http://localhost:8080/doctors/doc.png`;

export const doctorImgMap = {
  1: `http://localhost:8080/doctors/doc1.png`,
  2: `http://localhost:8080/doctors/doc2.png`,
  3: `http://localhost:8080/doctors/doc3.png`,
  4: `http://localhost:8080/doctors/doc4.png`,
  5: `http://localhost:8080/doctors/doc5.png`,
  6: `http://localhost:8080/doctors/doc6.png`,
  7: `http://localhost:8080/doctors/doc7.png`,
  8: `http://localhost:8080/doctors/doc8.png`,
  9: `http://localhost:8080/doctors/doc9.png`,
  10: `http://localhost:8080/doctors/doc10.png`,
  11: `http://localhost:8080/doctors/doc11.png`,
  12: `http://localhost:8080/doctors/doc12.png`,
  13: `http://localhost:8080/doctors/doc13.png`,
  14: `http://localhost:8080/doctors/doc14.png`,
  15: `http://localhost:8080/doctors/doc15.png`,
  // ...
};

export const getDoctorImg = (id) => doctorImgMap[id] ?? doctorImgById(id);
