// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { Home, ArrowLeft } from "lucide-react";

// export default function NotFound() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
//       <div className="container mx-auto px-4 text-center">
//         <div className="max-w-2xl mx-auto">
//           {/* 404 Text */}
//           <h1 className="text-9xl md:text-[12rem] font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
//             404
//           </h1>
          
//           {/* Message */}
//           <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">
//             Page Not Found
//           </h2>
//           <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
//             Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
//           </p>
          
//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//             <Link href="/">
//               <Button
//                 size="lg"
//                 className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
//               >
//                 <Home className="mr-2 w-5 h-5" />
//                 Back to Home
//               </Button>
//             </Link>
//             <Button
//               size="lg"
//               variant="outline"
//               onClick={() => window.history.back()}
//               className="border-2"
//             >
//               <ArrowLeft className="mr-2 w-5 h-5" />
//               Go Back
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";
export default function NotFound() {
  return (
    <div>
      <h1>Page not found</h1>
      <button onClick={() => window.location.href = '/'}>Go Home</button>
    </div>
  )
}
