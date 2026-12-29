package config

import (
	"path/filepath"
	"sort"
)

// ListPersonas returns the persona registry sorted by name.
func (r *FileRepository) ListPersonas() ([]Persona, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.listPersonasLocked()
}

func (r *FileRepository) listPersonasLocked() ([]Persona, error) {
	f, err := r.LoadPersonasFile()
	if err != nil {
		return nil, err
	}
	sort.Slice(f.Personas, func(i, j int) bool { return f.Personas[i].Name < f.Personas[j].Name })
	return f.Personas, nil
}

// LoadPersonasFile reads and normalizes the persona-registry YAML payload.
func (r *FileRepository) LoadPersonasFile() (PersonasFile, error) {
	path := filepath.Join(r.dir, PersonasFilename)
	f := PersonasFile{}
	if err := ReadYAML(path, &f); err != nil {
		return PersonasFile{}, err
	}
	if f.SchemaVersion == 0 {
		f.SchemaVersion = SchemaVersion
	}
	if f.Personas == nil {
		f.Personas = []Persona{}
	}
	return f, nil
}

// WritePersonasFile writes personas data using the current schema version.
func (r *FileRepository) WritePersonasFile(f PersonasFile) error {
	f.SchemaVersion = SchemaVersion
	return r.WriteAtomic(filepath.Join(r.dir, PersonasFilename), f)
}
