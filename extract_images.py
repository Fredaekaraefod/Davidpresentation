import sys
import os
from pptx import Presentation

def extract_images(pptx_path, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    prs = Presentation(pptx_path)
    for i, slide in enumerate(prs.slides):
        img_count = 1
        for shape in slide.shapes:
            if hasattr(shape, "image"):
                image = shape.image
                ext = image.ext
                image_bytes = image.blob
                image_filename = f"slide_{i+1}_image_{img_count}.{ext}"
                with open(os.path.join(out_dir, image_filename), 'wb') as f:
                    f.write(image_bytes)
                print(f"Extracted: {image_filename}")
                img_count += 1

if __name__ == "__main__":
    extract_images(sys.argv[1], sys.argv[2])
