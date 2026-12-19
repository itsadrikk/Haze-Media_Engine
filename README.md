# Image Resizer & Video Compressor

A web app for resizing images and compressing videos. Upload a file, choose your settings, and download the result.

<!-- Add a screenshot or GIF of the app here -->
![App screenshot](./docs/screenshot.png)

## Features

- **Image resizing**: Scale images by percentage or set exact dimensions, with an optional aspect-ratio lock to prevent distortion.
- **Video compression**: Reduce file size by adjusting quality or bitrate settings.
- **Common formats**: Works with JPG, PNG, and WebP images, and MP4, MOV, and WebM videos.
- **Built with Next.js**: Uses the App Router, React, and TypeScript.

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)

## Getting Started

### Prerequisites

- Node.js 18.18 or later
- npm, yarn, pnpm, or bun

### Installation

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page reloads automatically as you edit files.

## Usage

### Resizing an Image

1. Upload an image.
2. Choose a resize mode: a percentage or custom width and height.
3. Keep the aspect ratio locked to avoid distortion.
4. Download the resized image.

### Compressing a Video

1. Upload a video file.
2. Pick a quality preset or set a target bitrate.
3. Start compression and wait for processing to finish.
4. Download the compressed video.

## Project Structure

```
├── app/
│   ├── layout.tsx    # Root layout and metadata
│   └── page.tsx      # Main page (edit this to get started)
├── public/           # Static assets
└── README.md
```

## Deployment

The easiest way to deploy is [Vercel](https://vercel.com/new), the company behind Next.js. See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for other options.

> **Note:** Serverless platforms limit execution time and request body size. Large video files may need a longer-running host or client-side processing.

## Contributing

Contributions are welcome. Open an issue to discuss a change, or fork the repository and submit a pull request.

1. Fork the project
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- 
