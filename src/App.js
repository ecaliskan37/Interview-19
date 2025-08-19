import React, { useEffect, useState, useRef } from 'react'
import CustomBlur from './components/CustomBlur'

function App() {
  const BASE_IMG_URL = 'https://picsum.photos/seed/sameimage/300'
  const [img, setImg] = useState(BASE_IMG_URL)
  const [blurValue, setblurValue] = useState(20)
  const imgRef = useRef()

  const getImg = async (blur) => {
    if (blur) {
      await fetch(`${BASE_IMG_URL}/?blur=${blurValue / 10}`).then(
        (response) => {
          if (response.status < 200 || response.status > 400) {
            imgRef.current.style.filter = `blur(${blurValue}px)`
          } else {
            response.blob().then((imgData) => {
              console.log(imgData)
              setImg(URL.createObjectURL(imgData))
            })
          }
        }
      )
    } else {
      await fetch(BASE_IMG_URL)
        .then((data) => data.blob())
        .then((imgData) => setImg(URL.createObjectURL(imgData)))
    }
  }

  useEffect(() => {
    if (blurValue) {
      getImg(blurValue)
    } else {
      getImg()
    }
  }, [blurValue])

  return (
    <div className="flex-col mr-10 justify-center items-center">
      <img ref={imgRef} src={img} alt="image" width={300} />
      <CustomBlur img={img} blurValue={blurValue} set={setblurValue} />
    </div>
  )
}

export default App
