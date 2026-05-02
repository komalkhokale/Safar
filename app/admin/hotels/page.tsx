"use client";

import { useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";

import { DndContext, closestCenter } from "@dnd-kit/core";

import {
  SortableContext,
  useSortable,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

type Hotel = {
  id: number;
  name: string;
  location: string;
  price: string;
  status: "Available" | "Not Available";
  images: string[];
};

export default function HotelsPage() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [search, setSearch] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [previewImages, setPreviewImages] = useState<string[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [newHotel, setNewHotel] = useState<Hotel>({
    id: 0,
    name: "",
    location: "",
    price: "",
    status: "Available",
    images: [],
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  // MULTI IMAGE UPLOAD
  const handleImages = (files: FileList, isEdit = false) => {
    const fileArray = Array.from(files);

    const readers = fileArray.map(
      (file) =>
        new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        }),
    );

    Promise.all(readers).then((imgs) => {
      if (isEdit && selectedHotel) {
        setSelectedHotel({
          ...selectedHotel,
          images: [...selectedHotel.images, ...imgs],
        });
      } else {
        setNewHotel({
          ...newHotel,
          images: [...newHotel.images, ...imgs],
        });
      }
    });
  };

  // DELETE IMAGE
  const removeImage = (index: number, isEdit = false) => {
    if (isEdit && selectedHotel) {
      setSelectedHotel({
        ...selectedHotel,
        images: selectedHotel.images.filter((_, i) => i !== index),
      });
    } else {
      setNewHotel({
        ...newHotel,
        images: newHotel.images.filter((_, i) => i !== index),
      });
    }
  };

  const filtered = hotels.filter((h) =>
    h.name.toLowerCase().includes(search.toLowerCase()),
  );

  // ADD
  const handleAdd = () => {
    if (!newHotel.name) return;

    if (newHotel.images.length < 5) {
      showToast("Minimum 5 images required ⚠️");
      return;
    }

    setHotels((prev) => [...prev, { ...newHotel, id: Date.now() }]);
    showToast("Hotel added ✅");

    setNewHotel({
      id: 0,
      name: "",
      location: "",
      price: "",
      status: "Available",
      images: [],
    });

    setIsAddOpen(false);
  };

  // EDIT
  const handleSave = () => {
    if (!selectedHotel) return;

    setHotels((prev) =>
      prev.map((h) => (h.id === selectedHotel.id ? selectedHotel : h)),
    );

    showToast("Hotel updated ✏️");
    setSelectedHotel(null);
  };

  // DELETE
  const confirmDelete = () => {
    if (deleteId === null) return;

    setHotels((prev) => prev.filter((h) => h.id !== deleteId));
    showToast("Hotel deleted ❌");
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* TOAST */}
      {toast && (
        <div className="fixed top-5 right-5 bg-black text-white px-4 py-2 rounded-lg text-sm z-50">
          {toast}
        </div>
      )}

      {/* HEADER */}
      <div className="flex justify-between">
        <h1 className="text-lg font-semibold">Hotels</h1>

        <button
          onClick={() => setIsAddOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
        >
          + Add Hotel
        </button>
      </div>

      {/* SEARCH */}
      <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow-sm w-[260px]">
        <Search size={16} />
        <input
          placeholder="Search hotel..."
          className="ml-2 outline-none text-sm w-full"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl p-4 space-y-2">
        <div className="grid grid-cols-6 text-xs text-gray-400 px-4 py-2">
          <span>Image</span>
          <span>Name</span>
          <span>Location</span>
          <span>Price</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        {filtered.map((hotel) => (
          <div
            key={hotel.id}
            className="grid grid-cols-6 items-center bg-gray-50 px-4 py-3 rounded-xl"
          >
            <img
              src={hotel.images[0] || "https://via.placeholder.com/50"}
              className="w-12 h-12 rounded object-cover"
            />

            <span>{hotel.name}</span>
            <span>{hotel.location}</span>
            <span>{hotel.price}</span>

            <span
              className={`text-xs px-3 py-1 rounded-full w-fit ${
                hotel.status === "Available"
                  ? "bg-green-100 text-green-600"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {hotel.status}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedHotel(hotel)}
                className="p-2 bg-blue-50 text-blue-600 rounded-lg"
              >
                <Pencil size={16} />
              </button>

              <button
                onClick={() => setDeleteId(hotel.id)}
                className="p-2 bg-red-50 text-red-600 rounded-lg"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ADD MODAL */}
      {isAddOpen && (
        <div
          className="fixed inset-0 bg-black/30 flex justify-center items-center"
          onClick={() => setIsAddOpen(false)}
        >
          <div
            className="bg-white p-6 rounded-xl w-96 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Add Hotel</h2>

            <input
              placeholder="Name"
              value={newHotel.name}
              onChange={(e) =>
                setNewHotel({ ...newHotel, name: e.target.value })
              }
              className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg text-sm"
            />

            <input
              placeholder="Location"
              value={newHotel.location}
              onChange={(e) =>
                setNewHotel({ ...newHotel, location: e.target.value })
              }
              className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg text-sm"
            />

            <input
              placeholder="Price"
              value={newHotel.price}
              onChange={(e) =>
                setNewHotel({ ...newHotel, price: e.target.value })
              }
              className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg text-sm"
            />

            <select
              value={newHotel.status}
              onChange={(e) =>
                setNewHotel({ ...newHotel, status: e.target.value as any })
              }
              className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg text-sm"
            >
              <option>Available</option>
              <option>Not Available</option>
            </select>

            {/* UPLOAD BUTTON */}
            <label className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-indigo-500 text-sm text-gray-500">
              Upload Images
              <input
                type="file"
                multiple
                hidden
                onChange={(e) => e.target.files && handleImages(e.target.files)}
              />
            </label>

            {/* IMAGE GRID */}
            <div className="grid grid-cols-3 gap-2">
              {newHotel.images.map((img, i) => (
                <div key={i} className="relative group">
                  <img
                    src={img}
                    onClick={() => {
                      setPreviewImages(newHotel.images);
                      setActiveIndex(i);
                    }}
                    className="w-full h-20 object-cover rounded cursor-pointer"
                  />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-black/60 text-white text-xs px-2 rounded opacity-0 group-hover:opacity-100"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsAddOpen(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {selectedHotel && (
        <div
          className="fixed inset-0 bg-black/30 flex justify-center items-center"
          onClick={() => setSelectedHotel(null)}
        >
          <div
            className="bg-white p-6 rounded-xl w-96 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Edit Hotel</h2>

            <input
              value={selectedHotel.name}
              onChange={(e) =>
                setSelectedHotel({ ...selectedHotel, name: e.target.value })
              }
              className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg text-sm"
            />

            <input
              value={selectedHotel.location}
              onChange={(e) =>
                setSelectedHotel({ ...selectedHotel, location: e.target.value })
              }
              className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg text-sm"
            />

            <select
              value={selectedHotel.status}
              onChange={(e) =>
                setSelectedHotel({
                  ...selectedHotel,
                  status: e.target.value as any,
                })
              }
              className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg text-sm"
            >
              <option>Available</option>
              <option>Not Available</option>
            </select>

            <label className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-indigo-500 text-sm text-gray-500">
              Upload Images
              <input
                type="file"
                multiple
                hidden
                onChange={(e) =>
                  e.target.files && handleImages(e.target.files, true)
                }
              />
            </label>

            <div className="grid grid-cols-3 gap-2">
              {selectedHotel.images.map((img, i) => (
                <div key={i} className="relative group">
                  <img
                    src={img}
                    onClick={() => {
                      setPreviewImages(selectedHotel.images);
                      setActiveIndex(i);
                    }}
                    className="w-full h-20 object-cover rounded cursor-pointer"
                  />
                  <button
                    onClick={() => removeImage(i, true)}
                    className="absolute top-1 right-1 bg-black/60 text-white text-xs px-2 rounded opacity-0 group-hover:opacity-100"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSelectedHotel(null)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IMAGE PREVIEW MODAL */}
      {previewImages && (
        <div
          className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
          onClick={() => setPreviewImages(null)}
        >
          <div
            className="relative max-w-3xl w-full px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewImages[activeIndex]}
              className="w-full max-h-[80vh] object-contain rounded"
            />

            <button
              onClick={() => setPreviewImages(null)}
              className="absolute top-2 right-2 text-white text-lg"
            >
              ✕
            </button>

            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === 0 ? previewImages.length - 1 : prev - 1,
                )
              }
              className="absolute left-2 top-1/2 text-white text-2xl"
            >
              ‹
            </button>

            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === previewImages.length - 1 ? 0 : prev + 1,
                )
              }
              className="absolute right-2 top-1/2 text-white text-2xl"
            >
              ›
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {deleteId !== null && (
        <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl space-y-3 text-center">
            <h2>Delete Hotel?</h2>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
