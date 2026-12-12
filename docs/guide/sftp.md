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
