# Run from RStudio with source() to preview the public main branch.
(function() {
  work <- tempfile("Store-Front-")
  dir.create(work)
  archive <- file.path(work, "main.zip")
  url <- "https://codeload.github.com/thenerdiestwanderer-cell/Store-Front/zip/refs/heads/main"

  message("Downloading Store-Front from GitHub main...")
  status <- utils::download.file(url, archive, mode = "wb", cacheOK = FALSE, quiet = TRUE)
  if (status != 0L) stop("Could not download Store-Front from GitHub.")
  utils::unzip(archive, exdir = work)
  root <- file.path(work, "Store-Front-main")
  index <- file.path(root, "index.html")
  if (!file.exists(index)) stop("The downloaded archive is missing index.html.")

  if (requireNamespace("httpuv", quietly = TRUE)) {
    port <- httpuv::randomPort()
    server <- httpuv::startServer("127.0.0.1", port, list(staticPaths = list("/" = root)))
    on.exit(server$stop())
    address <- sprintf("http://127.0.0.1:%d/index.html", port)
    message("Storefront: ", address, "\nPress Esc in RStudio to stop.")
    utils::browseURL(address)
    repeat httpuv::service()
  } else {
    # A plain file URL also works because all assets and scripts are local.
    path <- normalizePath(index, winslash = "/")
    prefix <- if (.Platform$OS.type == "windows") "file:///" else "file://"
    address <- paste0(prefix, utils::URLencode(path))
    message("Storefront: ", address, "\nKeep R open while browsing.")
    utils::browseURL(address)
  }
})()
