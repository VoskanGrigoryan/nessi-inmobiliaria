create policy "Admins can list property uploads" on storage.objects
  for select to authenticated using (
    bucket_id in ('property-images', 'property-plans') and (select public.is_admin())
  );
