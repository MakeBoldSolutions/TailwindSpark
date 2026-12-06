import { Button, Modal, ModalContent, ModalFooter } from '@tailwindspark/ui-components';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import React from 'react';

/**
 * Modal component showcase section.
 *
 * Demonstrates modal variants including basic, confirmation, alert, form,
 * and large modals with keyboard navigation and accessibility.
 *
 * @returns Modal showcase section component
 *
 * @example
 * ```tsx
 * <ModalShowcase />
 * ```
 */
export const ModalShowcase: React.FC = () => {
  const [basicModal, setBasicModal] = React.useState(false);
  const [confirmModal, setConfirmModal] = React.useState(false);
  const [alertModal, setAlertModal] = React.useState(false);
  const [formModal, setFormModal] = React.useState(false);
  const [largeModal, setLargeModal] = React.useState(false);

  return (
    <section className="space-y-8">
      <div>
        <h2 className="mb-4 text-2xl font-bold text-text">Modal Components</h2>
        <p className="mb-6 text-text-muted">
          Accessible modals with various sizes and configurations.
        </p>
      </div>

      {/* Modal Triggers */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text">Modal Types</h3>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setBasicModal(true)}>Basic Modal</Button>
          <Button variant="secondary" onClick={() => setConfirmModal(true)}>
            Confirmation Modal
          </Button>
          <Button variant="warning" onClick={() => setAlertModal(true)}>
            Alert Modal
          </Button>
          <Button variant="success" onClick={() => setFormModal(true)}>
            Form Modal
          </Button>
          <Button variant="ghost" onClick={() => setLargeModal(true)}>
            Large Modal
          </Button>
        </div>
      </div>

      {/* Basic Modal */}
      <Modal isOpen={basicModal} onClose={() => setBasicModal(false)} title="Basic Modal" size="md">
        <ModalContent>
          <p className="text-text-muted">
            This is a basic modal with default configuration. It can contain any content and
            provides a clean, accessible interface for user interactions.
          </p>
          <div className="mt-4 rounded-lg bg-surface-alt p-4">
            <h4 className="mb-2 font-semibold text-text">Features:</h4>
            <ul className="space-y-1 text-sm text-text-muted">
              <li>• Keyboard navigation (ESC to close)</li>
              <li>• Click outside to close</li>
              <li>• Focus management</li>
              <li>• Smooth animations</li>
            </ul>
          </div>
        </ModalContent>
        <ModalFooter>
          <Button variant="secondary" onClick={() => setBasicModal(false)}>
            Cancel
          </Button>
          <Button onClick={() => setBasicModal(false)}>Got it</Button>
        </ModalFooter>
      </Modal>

      {/* Confirmation Modal */}
      <Modal
        isOpen={confirmModal}
        onClose={() => setConfirmModal(false)}
        size="sm"
        showCloseButton={false}
      >
        <ModalContent>
          <div className="mb-4 flex items-center gap-3">
            <div className="border-warning/30 bg-warning/10 flex h-10 w-10 items-center justify-center rounded-full border">
              <AlertCircle className="text-warning h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Confirm Action</h3>
              <p className="text-sm text-text-muted">Are you sure you want to delete this item?</p>
            </div>
          </div>
          <p className="text-text-muted">
            This action cannot be undone. The item will be permanently removed from your account.
          </p>
        </ModalContent>
        <ModalFooter>
          <Button variant="secondary" onClick={() => setConfirmModal(false)}>
            Cancel
          </Button>
          <Button variant="error" onClick={() => setConfirmModal(false)}>
            Delete
          </Button>
        </ModalFooter>
      </Modal>

      {/* Alert Modal */}
      <Modal isOpen={alertModal} onClose={() => setAlertModal(false)} size="md">
        <ModalContent>
          <div className="text-center">
            <div className="border-success/30 bg-success/10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border">
              <CheckCircle className="text-success h-8 w-8" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-text">Success!</h3>
            <p className="text-text-muted">
              Your changes have been saved successfully. You can now continue with your workflow.
            </p>
          </div>
        </ModalContent>
        <ModalFooter>
          <Button fullWidth onClick={() => setAlertModal(false)}>
            Continue
          </Button>
        </ModalFooter>
      </Modal>

      {/* Form Modal */}
      <Modal
        isOpen={formModal}
        onClose={() => setFormModal(false)}
        title="Create New Project"
        size="lg"
      >
        <ModalContent>
          <form className="space-y-4">
            <div>
              <label
                htmlFor="modal-project-name"
                className="mb-2 block text-sm font-medium text-text"
              >
                Project Name
              </label>
              <input
                id="modal-project-name"
                type="text"
                className="rounded-control w-full border border-border bg-surface px-3 py-2 text-text focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none"
                placeholder="Enter project name"
              />
            </div>
            <div>
              <label
                htmlFor="modal-description"
                className="mb-2 block text-sm font-medium text-text"
              >
                Description
              </label>
              <textarea
                id="modal-description"
                rows={3}
                className="rounded-control w-full border border-border bg-surface px-3 py-2 text-text focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none"
                placeholder="Describe your project"
              />
            </div>
            <div>
              <label htmlFor="modal-category" className="mb-2 block text-sm font-medium text-text">
                Category
              </label>
              <select
                id="modal-category"
                className="rounded-control w-full border border-border bg-surface px-3 py-2 text-text focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none"
              >
                <option value="">Select a category</option>
                <option value="web">Web Development</option>
                <option value="mobile">Mobile App</option>
                <option value="design">Design</option>
                <option value="other">Other</option>
              </select>
            </div>
          </form>
        </ModalContent>
        <ModalFooter>
          <Button variant="secondary" onClick={() => setFormModal(false)}>
            Cancel
          </Button>
          <Button onClick={() => setFormModal(false)}>Create Project</Button>
        </ModalFooter>
      </Modal>

      {/* Large Modal */}
      <Modal
        isOpen={largeModal}
        onClose={() => setLargeModal(false)}
        title="Large Content Modal"
        size="xl"
      >
        <ModalContent>
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 text-brand" />
              <div>
                <h4 className="mb-2 font-semibold text-text">About This Demo</h4>
                <p className="text-text-muted">
                  This modal demonstrates how larger content can be displayed effectively. The modal
                  scales appropriately and maintains good usability even with substantial content.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-panel border border-border bg-surface-alt p-4">
                <h5 className="mb-2 font-semibold text-text">Responsive Design</h5>
                <p className="text-sm text-text-muted">
                  Modals adapt to different screen sizes while maintaining usability.
                </p>
              </div>
              <div className="rounded-panel border-success/30 bg-success/10 border p-4">
                <h5 className="text-success mb-2 font-semibold">Accessibility</h5>
                <p className="text-success text-sm">
                  Built with keyboard navigation and screen reader support.
                </p>
              </div>
            </div>

            <div className="prose prose-sm max-w-none text-text-muted">
              <h4>Additional Features</h4>
              <ul>
                <li>Smooth animations and transitions</li>
                <li>Customizable sizes and configurations</li>
                <li>Portal rendering for proper layering</li>
                <li>Event handling for various interaction patterns</li>
                <li>Dark mode support with proper contrast</li>
              </ul>
            </div>
          </div>
        </ModalContent>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setLargeModal(false)}>
            Close
          </Button>
          <Button onClick={() => setLargeModal(false)}>Understood</Button>
        </ModalFooter>
      </Modal>
    </section>
  );
};
