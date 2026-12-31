//go:build linux

package puppetcache

import (
	"errors"
	"os"

	"golang.org/x/sys/unix"
)

// Open a freshly created directory without needing read permission, repair its
// mode through the same descriptor, then reopen it for ordinary directory I/O.
func openNewPrivateCacheDirectory(parent int, name string) (int, error) {
	pathFD, err := unix.Openat(parent, name, unix.O_PATH|unix.O_DIRECTORY|unix.O_NOFOLLOW|unix.O_CLOEXEC, 0)
	if err != nil {
		return -1, err
	}
	defer unix.Close(pathFD)
	var before unix.Stat_t
	if err = unix.Fstat(pathFD, &before); err != nil {
		return -1, err
	}
	if before.Mode&unix.S_IFMT != unix.S_IFDIR || int64(before.Uid) != int64(os.Geteuid()) {
		return -1, errors.New("new cache directory is not owned by current user")
	}
	if before.Mode&07777 != privateCacheDirectoryMode {
		if err = unix.Fchmodat(pathFD, "", privateCacheDirectoryMode, unix.AT_EMPTY_PATH); err != nil {
			return -1, err
		}
	}
	fd, err := unix.Openat(parent, name, unix.O_RDONLY|unix.O_DIRECTORY|unix.O_NOFOLLOW|unix.O_CLOEXEC, 0)
	if err != nil {
		return -1, err
	}
	var after unix.Stat_t
	if err = unix.Fstat(fd, &after); err != nil {
		_ = unix.Close(fd)
		return -1, err
	}
	if before.Dev != after.Dev || before.Ino != after.Ino || after.Mode&07777 != privateCacheDirectoryMode ||
		int64(after.Uid) != int64(os.Geteuid()) {
		_ = unix.Close(fd)
		return -1, errors.New("new cache directory changed during initialization")
	}
	return fd, nil
}
