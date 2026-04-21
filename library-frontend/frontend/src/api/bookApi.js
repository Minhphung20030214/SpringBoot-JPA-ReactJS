import axios from "axios";

const API_URL = "/api/books";

const apiClient = axios.create({
  baseURL: "",
});

function buildBookFormData(book) {
  const formData = new FormData();

  formData.append("title", book.title ?? "");
  formData.append("author", book.author ?? "");
  formData.append("category", book.category ?? "");
  formData.append("publisher", book.publisher ?? "");
  formData.append("publishedYear", String(book.publishedYear ?? ""));
  formData.append("quantity", String(book.quantity ?? 0));
  formData.append("description", book.description ?? "");
  formData.append("imageUrl", book.imageUrl ?? "");

  if (book.imageFile instanceof File) {
    formData.append("imageFile", book.imageFile);
  }

  return formData;
}

export function getBooks(params) {
  return apiClient.get(API_URL, { params });
}

export function getBookById(id) {
  return apiClient.get(`${API_URL}/${id}`);
}

export function createBook(book) {
  return apiClient.post(API_URL, buildBookFormData(book));
}

export function updateBook(id, book) {
  return apiClient.put(`${API_URL}/${id}`, buildBookFormData(book));
}

export function deleteBook(id) {
  return apiClient.delete(`${API_URL}/${id}`);
}
