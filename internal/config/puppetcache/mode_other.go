//go:build !linux

package puppetcache

import (
	"errors"
	"os"

	"golang.org/x/sys/unix"
)

// On systems without Linux's path-only descriptor, only repair permissions
// through an opened descriptor. If it cannot be opened, fail with a warning.
func openNewPrivateCacheDirectory(parent int, name string) (int, error) {
	fd, err := unix.Openat(parent, name, unix.O_RDONLY|unix.O_DIRECTORY|unix.O_NOFOLLOW|unix.O_CLOEXEC, 0)
	if err != nil {
		return -1, err
	}
	var info unix.Stat_t
	if err = unix.Fstat(fd, &info); err != nil {
		_ = unix.Close(fd)
		return -1, err
	}
	if info.Mode&unix.S_IFMT != unix.S_IFDIR || int64(info.Uid) != int64(os.Geteuid()) {
		_ = unix.Close(fd)
		return -1, errors.New("new cache directory is not owned by current user")
	}
	if err = unix.Fchmod(fd, privateCacheDirectoryMode); err != nil {
		_ = unix.Close(fd)
		return -1, err
	}
	return fd, nil
}
