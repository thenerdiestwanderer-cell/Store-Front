# Source the GitHub URL for main, or source this file in an extracted project to work offline.
(function() {
  script <- sys.frame(1)$ofile
  local_script <- is.character(script) && !grepl("^https?://", script) && file.exists(script)
  if (local_script) {
    root <- dirname(normalizePath(script))
  } else {
    message("Downloading Store-Front from GitHub main...")
    url <- "https://codeload.github.com/thenerdiestwanderer-cell/Store-Front/zip/refs/heads/main"
    archive <- tempfile(fileext = ".zip")
    status <- utils::download.file(url, archive, mode = "wb", cacheOK = FALSE, quiet = TRUE)
    if (status != 0L) stop("Could not download Store-Front from GitHub.")

    # Keep each version separate so a new download never overwrites local edits.
    parent <- path.expand("~/Documents/Store-Front")
    version <- substr(unname(tools::md5sum(archive)), 1, 10)
    root <- file.path(parent, paste0("main-", version))
    if (!dir.exists(root)) {
      staging <- tempfile("download-", tmpdir = parent)
      if (!dir.create(staging, recursive = TRUE)) stop("Cannot create a project in ", parent)
      utils::unzip(archive, exdir = staging)
      project <- file.path(staging, "Store-Front-main")
      if (!file.exists(file.path(project, "index.html")) || !file.rename(project, root)) {
        stop("Could not prepare the storefront in ", root)
      }
      unlink(staging, recursive = TRUE)
    }
  }

  index <- file.path(root, "index.html")
  if (!file.exists(index)) stop("Missing index.html in ", root)
  message("Editable project: ", file.path(root, "Store-Front.Rproj"))
  message("Offline homepage: ", index)
  if (interactive() && Sys.getenv("RSTUDIO") == "1") {
    tryCatch(utils::file.edit(index), error = function(e) message("Open index.html from the project folder to edit it."))
  }

  if (requireNamespace("httpuv", quietly = TRUE)) {
    port <- httpuv::randomPort()
    paths <- list("/" = httpuv::staticPath(root, headers = list("Cache-Control" = "no-cache")))
    server <- httpuv::startServer("127.0.0.1", port, list(staticPaths = paths))
    on.exit(server$stop())
    address <- sprintf("http://127.0.0.1:%d/index.html", port)
    message("Local preview: ", address, "\nPress Esc to stop the preview. Your files will stay on disk.")
    utils::browseURL(address)
    repeat httpuv::service()
  } else {
    path <- normalizePath(index, winslash = "/")
    prefix <- if (.Platform$OS.type == "windows") "file:///" else "file://"
    address <- paste0(prefix, utils::URLencode(path))
    message("Local preview: ", address)
    utils::browseURL(address)
  }
})()
