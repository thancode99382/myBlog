"use client";
import LayoutDefault from "@/components/layout/layoutDefault/LayoutDefault";
import { db } from "@/firebase/config";
import { doc, DocumentData, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, CalendarIcon, UserIcon, EyeIcon } from "@heroicons/react/24/outline";

interface Blog {
  title: string;
  content: string;
  description?: string;
  id: string;
  urlImg: string;
  authorName?: string;
  authorId?: string;
  createdAt?: any;
  [key: string]: any;
}

export default function ViewDetail({ params }: { params: { id: string } }) {
  const [document, setDocument] = useState<Blog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Function to format date
  const formatDate = (timestamp: any) => {
    if (!timestamp) return "Unknown date";
    
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      return new Intl.DateTimeFormat('vi-VN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    } catch (error) {
      return "Unknown date";
    }
  };

  useEffect(() => {
    if (!params.id) {
      setError("Invalid ID");
      return; // Exit early if no valid ID
    }

    const docRef = doc(db, "blogs", params.id);

    const unsubscribe = onSnapshot(
      docRef,
      (docSnapshot) => {
        if (docSnapshot.exists()) {
          setDocument({
            ...docSnapshot.data(),
            id: docSnapshot.id,
          } as Blog);
          setError(null); // Clear any previous errors
        } else {
          setDocument(null);
          setError("No document found with the given ID.");
        }
      },
      (error) => {
        console.error("Error fetching document:", error);
        setDocument(null);
        setError("Error fetching document.");
      }
    );

    // Cleanup function to unsubscribe from Firestore listener
    return () => unsubscribe();
  }, [params.id]);

  return (
    <div>
      <LayoutDefault>
        <div className="max-w-4xl mx-auto px-4 py-8">
          {error ? (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
                <div className="text-red-600 text-lg font-semibold mb-2">
                  Lỗi tải bài viết
                </div>
                <div className="text-red-500 mb-4">{error}</div>
                <button 
                  onClick={() => router.push("/news")}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Quay lại danh sách
                </button>
              </div>
            </div>
          ) : document ? (
            <article className="bg-white rounded-lg shadow-sm">
              {/* Back Navigation */}
              

              {/* Article Header */}
              <header className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
                  {document.title}
                </h1>
                
                {/* Article Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  {document.authorName && (
                    <div className="flex items-center gap-1">
                      <UserIcon className="w-4 h-4" />
                      <span>Bởi {document.authorName}</span>
                    </div>
                  )}
                  
                  {document.createdAt && (
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{formatDate(document.createdAt)}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                
              </header>

              {/* Featured Image */}
              {document.urlImg && (
                <div className="mb-8">
                  <div className="relative overflow-hidden rounded-xl shadow-lg">
                    <img 
                      src={document.urlImg} 
                      alt={document.title}
                      className="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              )}



              {/* Article Content */}
              <div className="prose prose-lg max-w-none">
                <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                  {document.content}
                </div>
              </div>

              {/* Article Footer */}
              {/* <footer className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="text-sm text-gray-500">
                    Bài viết được tạo vào {formatDate(document.createdAt)}
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push("/news")}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors text-sm"
                    >
                      Xem thêm bài viết
                    </button>
                    
                    <button
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors text-sm"
                    >
                      Lên đầu trang
                    </button>
                  </div>
                </div>
              </footer> */}
            </article>
          ) : (
            <div className="flex justify-center items-center min-h-[400px]">
              <LoadingSpinner />
            </div>
          )}
        </div>
      </LayoutDefault>
    </div>
  );
}
