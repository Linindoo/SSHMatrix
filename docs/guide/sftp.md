---
title: SFTP File Manager — SSHMatrix
description: 'Browse remote directories over SFTP, upload and download files and whole directory trees in batches, edit remote files directly in the IDE editor, and auto-follow the terminal working directory.'
head:
  - - meta
    - name: keywords
      content: SFTP client for IntelliJ IDEA, edit remote files in IDE, SFTP upload download plugin, remote file browser
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can I edit a remote file without downloading it first?","acceptedAnswer":{"@type":"Answer","text":"Yes. Open the file in the IDE editor, then Save writes the buffer back to the remote host over SFTP. Sync From Server re-downloads the remote content and Save As keeps a local copy."}},{"@type":"Question","name":"What if the server does not support SFTP?","acceptedAnswer":{"@type":"Answer","text":"The SFTP panel reports SFTP Is Unsupported instead of showing a file list, because the remote server must run an SFTP subsystem."}},{"@type":"Question","name":"Can the SFTP panel follow the terminal directory?","acceptedAnswer":{"@type":"Answer","text":"Yes. Enable Sftp Auto-Follow and changing directories in the shell moves the file browser to the same remote location."}}]}'
---

# SFTP File Manager

The SFTP panel browses the remote filesystem over the same SSH session as your terminal. Upload, download, edit, and delete files without a separate FTP client.

## Requirements

The remote server must run an SFTP subsystem. If the server does not support SFTP, the panel reports **SFTP Is Unsupported** instead of showing a file list.

## Browsing

The left pane shows a remote directory tree. Selecting a directory loads its contents into the table on the right with these columns:

| Column | Meaning |
| --- | --- |
| File | Name of the file or directory |
| Size | Size in bytes |
| Create Time | Remote creation timestamp |
| Update Time | Last modification timestamp |
| Permission | POSIX permission string |

Double-click a directory to descend into it, or use the parent directory to navigate up.

## Uploading and downloading

- **Upload** sends local files to the current remote directory. Multiple files can be selected and uploaded together.
- **Download** pulls remote files to a local directory you choose.
- Progress is shown per transfer, and large transfers run in the background so the IDE stays responsive.

To upload a whole directory tree, select the directory in the local file collection and upload it — the structure is recreated on the remote side.

## Editing remote files

Open a remote text file directly in the IDE editor. The file is loaded into a light-weight editor with syntax highlighting based on its extension.

- **Save** writes the buffer back to the remote host over SFTP.
- **Sync From Server** re-downloads the remote content, discarding local edits.
- **Save As** stores a local copy without modifying the remote file.

Binary or unsupported file types are not opened in the editor; use **Download** instead.

## Directory follow

Enable **Sftp Auto-Follow** to keep the SFTP panel synchronized with the terminal's working directory. Changing directories in the shell moves the file browser to the same location.

## Deleting

Select one or more files and use **Delete**. A confirmation prompt is shown, since deletion on the remote host is immediate and not recoverable from the IDE.

## Next steps

- [Forward ports with tunnels](/guide/tunnel)
- [Manage containers](/guide/container)
