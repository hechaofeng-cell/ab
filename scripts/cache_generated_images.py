from pathlib import Path
import re
import urllib.parse
import urllib.request


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "src" / "data" / "cases"
OUTPUT_DIR = ROOT / "public" / "assets" / "generated"
PATTERN = re.compile(r'buildGeneratedImageUrl\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,?\s*\)', re.S)


def base36(number: int) -> str:
    chars = "0123456789abcdefghijklmnopqrstuvwxyz"
    if number == 0:
        return "0"

    result = ""
    while number:
        number, remainder = divmod(number, 36)
        result = chars[remainder] + result
    return result


def build_asset_id(prompt: str, image_size: str) -> str:
    seed = f"{image_size}:{prompt}"
    hash_value = 5381

    for char in seed:
        hash_value = ((hash_value << 5) + hash_value + ord(char)) & 0xFFFFFFFF

    return base36(hash_value)


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    prompt_pairs: list[tuple[str, str]] = []
    for file_path in SOURCE_DIR.glob("*.ts"):
        text = file_path.read_text(encoding="utf-8")
        prompt_pairs.extend(PATTERN.findall(text))

    unique_pairs = list(dict.fromkeys(prompt_pairs))
    downloaded = 0

    for prompt, image_size in unique_pairs:
        file_name = f"{build_asset_id(prompt, image_size)}.jpg"
        target_path = OUTPUT_DIR / file_name

        if target_path.exists() and target_path.stat().st_size > 0:
            continue

        remote_url = (
            "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt="
            f"{urllib.parse.quote(prompt)}&image_size={urllib.parse.quote(image_size)}"
        )
        print(f"downloading {file_name}")

        with urllib.request.urlopen(remote_url, timeout=60) as response:
            target_path.write_bytes(response.read())

        downloaded += 1

    print(f"downloaded {downloaded} new images")
    print(f"total generated images: {len(list(OUTPUT_DIR.glob('*.jpg')))}")


if __name__ == "__main__":
    main()
