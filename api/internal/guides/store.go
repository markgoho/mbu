package guides

import (
	"context"
	"errors"
	"fmt"
	"io/fs"

	"cloud.google.com/go/storage"
	"google.golang.org/api/option"
)

// Bucket is the Store of the deployed service: a private Cloud Storage
// bucket, read as the runtime service account.
type Bucket struct {
	bucket *storage.BucketHandle
}

// OpenBucket connects to the bucket name. opts are for tests.
func OpenBucket(ctx context.Context, name string, opts ...option.ClientOption) (*Bucket, error) {
	client, err := storage.NewClient(ctx, opts...)
	if err != nil {
		return nil, fmt.Errorf("open the guides bucket: %w", err)
	}
	return &Bucket{bucket: client.Bucket(name)}, nil
}

// Get reads one object.
func (b *Bucket) Get(ctx context.Context, name string) ([]byte, error) {
	r, err := b.bucket.Object(name).NewReader(ctx)
	if errors.Is(err, storage.ErrObjectNotExist) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, fmt.Errorf("read %s: %w", name, err)
	}
	return readAll(r, name)
}

// Files is the Store of a local run: the output folder of
// scripts/build-paid-guides.ts.
type Files struct {
	FS fs.FS
}

// Get reads one file.
func (f Files) Get(_ context.Context, name string) ([]byte, error) {
	file, err := f.FS.Open(name)
	if errors.Is(err, fs.ErrNotExist) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, fmt.Errorf("read %s: %w", name, err)
	}
	return readAll(file, name)
}
