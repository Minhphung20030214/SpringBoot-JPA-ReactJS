import { useEffect, useState } from "react";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const defaultValues = {
  title: "",
  author: "",
  category: "",
  publisher: "",
  publishedYear: "",
  quantity: 0,
  description: "",
  imageUrl: "",
  imageFile: null,
};

function validateForm(values, hasCurrentImage) {
  const currentYear = new Date().getFullYear() + 1;
  const errors = {};

  if (!values.title.trim()) {
    errors.title = "Ten sach khong duoc de trong.";
  } else if (values.title.trim().length < 2) {
    errors.title = "Ten sach phai co it nhat 2 ky tu.";
  } else if (values.title.trim().length > 180) {
    errors.title = "Ten sach toi da 180 ky tu.";
  }

  if (!values.author.trim()) {
    errors.author = "Tac gia khong duoc de trong.";
  } else if (values.author.trim().length < 2) {
    errors.author = "Ten tac gia phai co it nhat 2 ky tu.";
  } else if (values.author.trim().length > 120) {
    errors.author = "Tac gia toi da 120 ky tu.";
  }

  if (values.category.trim().length > 100) {
    errors.category = "The loai toi da 100 ky tu.";
  }

  if (values.publisher.trim().length > 120) {
    errors.publisher = "Nha xuat ban toi da 120 ky tu.";
  }

  const publishedYear = Number(values.publishedYear);
  if (!values.publishedYear && values.publishedYear !== 0) {
    errors.publishedYear = "Nam xuat ban khong duoc de trong.";
  } else if (!Number.isInteger(publishedYear) || publishedYear < 1000 || publishedYear > currentYear) {
    errors.publishedYear = `Nam xuat ban phai nam trong khoang 1000 - ${currentYear}.`;
  }

  const quantity = Number(values.quantity);
  if (values.quantity === "" || values.quantity === null || values.quantity === undefined) {
    errors.quantity = "So luong khong duoc de trong.";
  } else if (!Number.isInteger(quantity) || quantity < 0) {
    errors.quantity = "So luong phai la so nguyen khong am.";
  } else if (quantity > 100000) {
    errors.quantity = "So luong qua lon.";
  }

  if (values.description.trim().length > 2000) {
    errors.description = "Mo ta toi da 2000 ky tu.";
  }

  if (values.imageFile) {
    if (!ALLOWED_IMAGE_TYPES.includes(values.imageFile.type)) {
      errors.imageFile = "Chi chap nhan anh JPG, PNG, WEBP hoac GIF.";
    } else if (values.imageFile.size > MAX_IMAGE_SIZE) {
      errors.imageFile = "Dung luong anh phai nho hon 5MB.";
    }
  }

  if (!values.imageFile && !hasCurrentImage) {
    errors.imageFile = "Nen tai anh bia de giao dien dep hon va dat diem thuong.";
  }

  return errors;
}

function BookForm({
  initialData,
  onSubmit,
  submitText,
  submitting = false,
  serverErrors = {},
}) {
  const [formData, setFormData] = useState(defaultValues);
  const [clientErrors, setClientErrors] = useState({});
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!initialData) {
      return;
    }

    setFormData({
      title: initialData.title ?? "",
      author: initialData.author ?? "",
      category: initialData.category ?? "",
      publisher: initialData.publisher ?? "",
      publishedYear: initialData.publishedYear ?? "",
      quantity: initialData.quantity ?? 0,
      description: initialData.description ?? "",
      imageUrl: initialData.imageUrl ?? "",
      imageFile: null,
    });
    setPreviewUrl(initialData.imageUrl ?? "");
  }, [initialData]);

  useEffect(() => {
    if (!formData.imageFile) {
      return undefined;
    }

    const objectUrl = URL.createObjectURL(formData.imageFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [formData.imageFile]);

  const mergedErrors = { ...clientErrors, ...serverErrors };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setClientErrors((prev) => ({ ...prev, [name]: undefined }));
    setFormData((prev) => ({
      ...prev,
      [name]: name === "publishedYear" || name === "quantity" ? value : value,
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] ?? null;
    setClientErrors((prev) => ({ ...prev, imageFile: undefined }));
    setFormData((prev) => ({
      ...prev,
      imageFile: file,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateForm(formData, Boolean(formData.imageUrl || previewUrl));
    setClientErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    await onSubmit({
      ...formData,
      publishedYear: Number(formData.publishedYear),
      quantity: Number(formData.quantity),
    });
  };

  return (
    <form className="book-form card-panel" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field-group field-span-2">
          <label htmlFor="title">Ten sach</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Nhap ten dau sach"
            type="text"
          />
          {mergedErrors.title && <small className="field-error">{mergedErrors.title}</small>}
        </div>

        <div className="field-group">
          <label htmlFor="author">Tac gia</label>
          <input
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Nhap ten tac gia"
            type="text"
          />
          {mergedErrors.author && <small className="field-error">{mergedErrors.author}</small>}
        </div>

        <div className="field-group">
          <label htmlFor="category">The loai</label>
          <input
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Cong nghe, Van hoc..."
            type="text"
          />
          {mergedErrors.category && <small className="field-error">{mergedErrors.category}</small>}
        </div>

        <div className="field-group">
          <label htmlFor="publisher">Nha xuat ban</label>
          <input
            id="publisher"
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            placeholder="Nhap nha xuat ban"
            type="text"
          />
          {mergedErrors.publisher && <small className="field-error">{mergedErrors.publisher}</small>}
        </div>

        <div className="field-group">
          <label htmlFor="publishedYear">Nam xuat ban</label>
          <input
            id="publishedYear"
            name="publishedYear"
            value={formData.publishedYear}
            onChange={handleChange}
            placeholder="2025"
            type="number"
          />
          {mergedErrors.publishedYear && (
            <small className="field-error">{mergedErrors.publishedYear}</small>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="quantity">So luong</label>
          <input
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="10"
            type="number"
          />
          {mergedErrors.quantity && <small className="field-error">{mergedErrors.quantity}</small>}
        </div>

        <div className="field-group field-span-2">
          <label htmlFor="description">Mo ta</label>
          <textarea
            id="description"
            name="description"
            rows="5"
            value={formData.description}
            onChange={handleChange}
            placeholder="Tom tat noi dung, gia tri, doi tuong doc gia..."
          />
          <div className="field-meta">
            <span>{formData.description.length}/2000 ky tu</span>
            {mergedErrors.description && (
              <small className="field-error">{mergedErrors.description}</small>
            )}
          </div>
        </div>

        <div className="field-group field-span-2">
          <label htmlFor="imageFile">Anh bia sach</label>
          <input
            accept="image/png,image/jpeg,image/webp,image/gif"
            id="imageFile"
            name="imageFile"
            onChange={handleFileChange}
            type="file"
          />
          <small className="field-hint">Nen dung anh JPG, PNG, WEBP hoac GIF, toi da 5MB.</small>
          {mergedErrors.imageFile && <small className="field-error">{mergedErrors.imageFile}</small>}
        </div>
      </div>

      <div className="book-form-preview">
        <div className="preview-card">
          <span className="preview-label">Xem truoc anh bia</span>
          <div className="preview-frame">
            {previewUrl ? (
              <img alt={formData.title || "Preview"} src={previewUrl} />
            ) : (
              <div className="preview-empty">Chua co anh duoc chon</div>
            )}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn btn-dark btn-lg" disabled={submitting} type="submit">
          {submitting ? "Dang xu ly..." : submitText}
        </button>
      </div>
    </form>
  );
}

export default BookForm;
