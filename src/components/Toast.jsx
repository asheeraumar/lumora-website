import { useEffect } from "react"

function Toast({ message, show, setShow }) {

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => setShow(false), 2500)
      return () => clearTimeout(timer)
    }
  }, [show])

  if (!show) return null

  return (
    <div className="fixed bottom-10 right-10 bg-green-500 text-white px-6 py-3 rounded-full shadow-xl animate-bounce z-50">
      {message}
    </div>
  )
}

export default Toast