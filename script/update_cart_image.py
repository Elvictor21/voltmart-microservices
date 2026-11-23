import os
import re


pattern = r"quay\.io/ghost_net/cart_service:\S+"
image_tag = os.environ.get("GITHUB_SHA")

if not image_tag:
    raise SystemExit("Error: GitHub SHA is missing.")

new_image = f"quay.io/ghost_net/cart_service:{image_tag}"

with open("k8s/cart-service.yaml", "r") as file:
    content = file.read()

updated_text, replacements = re.subn(pattern, new_image, content)

if replacements !=1 :
    raise SystemExit(f"Error: Expected to replace exactly one occurrence of the image tag, but found {replacements}.")

with open("k8s/cart-service.yaml", "w") as file:
    file.write(updated_text)
print(f"Successfully updated Cart Service image to: {new_image}")