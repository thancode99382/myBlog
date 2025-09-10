"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { db } from "@/firebase/config";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import LayoutDefault from "@/components/layout/layoutDefault/LayoutDefault";
import React, { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
// import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/contexts/AuthContext";
import { uploadToCloudinary } from "@/lib/cloudinaryUpload";

const formSchema = z.object({
  title: z.string().min(1, "Tiêu đề không được để trống"),
  description: z.string().min(1, "Miêu tả không được để trống"),
  content: z.string().min(1, "Nội dung không được để trống"),
  urlImg: z.string().url("URL ảnh không hợp lệ").min(1, "Ảnh không được để trống"),
});

export default function Create() {


  const router = useRouter();
  const { user, loading } = useAuth();
  


  const notify = () => toast("Bạn đã tạo thành công");
  const notifyWarning = () => toast("Nội dung của bạn không đầy đủ");
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      content: "",
      urlImg: "",
    },
  });



  useEffect(() => {
    const handleUpload = async () => {
      if (!file) return;
      setUploading(true);

      try {
        const { url: uploadedUrl } = await uploadToCloudinary(file);
        setUrl(uploadedUrl);
        form.setValue('urlImg', uploadedUrl);
        toast.success("Ảnh đã được tải lên thành công!");
      } catch (error) {
        toast.error("Tải ảnh lên thất bại. Vui lòng thử lại.");
        setFile(null); // Reset file on error
      } finally {
        setUploading(false);
      }
    };

    handleUpload();
  }, [file, form])


  async function onSubmit(values: z.infer<typeof formSchema>) {
    // Check if user is authenticated before submitting
    if (!user) {
      toast.error("Bạn cần đăng nhập để tạo bài viết");
      router.push("/login");
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "blogs"), {
        title: values.title,
        description: values.description,
        content: values.content,
        urlImg: url || "",
        authorId: user?.uid,
        authorName: user?.displayName || user?.email,
        createdAt: serverTimestamp(),
      });

      notify();
      router.push("/news");

    } catch (error) {

      toast.error("Có lỗi xảy ra khi tạo bài viết");
    }

    form.reset();
  }

  return (
    <LayoutDefault>
      <div>
        <div className="font-bold text-2xl mb-6">Tạo blog</div>

        {/* Show login prompt if not authenticated */}
        {!loading && !user && (
          <div className=" p-6 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-indigo-700 mb-2">
                  Bạn cần đăng nhập để tạo bài viết
                </h3>
                <p className="text-indigo-700">
                  Vui lòng đăng nhập hoặc tạo tài khoản để có thể viết blog.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => router.push("/login")}
                  className="bg-indigo-500 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Đăng nhập
                </button>
              </div>
            </div>
          </div>
        )}

        <div className={`${!user && !loading ? 'opacity-50 pointer-events-none' : ''}`}>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-8 "
            >
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tiêu đề</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập tiêu đề của bạn vào"
                        {...field}
                        disabled={!user && !loading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Miêu tả</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập miêu tả của bạn vào"
                        {...field}
                        disabled={!user && !loading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nội dung</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Nhập nội dung của bạn vào"
                        {...field}
                        disabled={!user && !loading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="urlImg"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chọn ảnh</FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                disabled={uploading}
                className={!user && !loading ? 'opacity-50 cursor-not-allowed' : ''}
              >
                {!user && !loading ? 'Cần đăng nhập để tạo bài viết' : 'Tạo'}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </LayoutDefault>
  );
}
